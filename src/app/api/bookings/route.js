import { auth, db } from '@/lib/auth';
import { animalData } from '@/lib/getData';

const readText = (value) => (typeof value === 'string' ? value.trim() : '');

export async function POST(request) {
    const origin = request.headers.get('origin');
    const appOrigin = new URL(process.env.BETTER_AUTH_URL).origin;

    if (origin !== appOrigin) {
        return Response.json({ error: 'Request origin is not allowed.' }, { status: 403 });
    }

    const session = await auth.api.getSession({ headers: request.headers });

    if (!session?.user) {
        return Response.json({ error: 'Please log in to book an animal.' }, { status: 401 });
    }

    let payload;
    try {
        payload = await request.json();
    } catch {
        return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return Response.json({ error: 'Invalid booking details.' }, { status: 400 });
    }

    const animalId = Number(payload.animalId);
    const animal = animalData.find((item) => item.id === animalId);
    const name = readText(payload.name);
    const email = readText(payload.email).toLowerCase();
    const phone = readText(payload.phone);
    const address = readText(payload.address);

    if (!animal) {
        return Response.json({ error: 'The selected animal could not be found.' }, { status: 404 });
    }

    if (
        !name
        || name.length > 120
        || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        || email.length > 254
        || !/^\+?[0-9][0-9\s()-]{6,22}$/.test(phone)
        || phone.length > 24
        || !address
        || address.length > 300
    ) {
        return Response.json({ error: 'Please provide valid contact details.' }, { status: 400 });
    }

    try {
        const result = await db.collection('bookings').insertOne({
            animalId: animal.id,
            animalName: animal.name,
            userId: session.user.id,
            name,
            email,
            phone,
            address,
            status: 'pending',
            createdAt: new Date(),
        });

        return Response.json(
            { bookingId: result.insertedId.toString(), message: 'Booking request received.' },
            { status: 201 },
        );
    } catch (error) {
        console.error('Failed to save animal booking.', error);
        return Response.json({ error: 'Unable to save your booking right now.' }, { status: 500 });
    }
}
