const animalList = async () => {
    const res = await fetch('https://jsonkeeper.com/b/LPX7Q').then((res) => res.json());
    return res;
}
export const animalData = await animalList();