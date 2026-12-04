import AnimalCard from "./components/AnimalCard";
import "./App.css";

function App() {
  const animals = [
    {
      id: 1,
      name: "Առյուծ",
      type: "Գիշատիչ",
      habitat: "Սավաննա",
      description: "Կենդանիների արքան, ապրում է խմբերով՝ փրայդներով։",
      image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500"
    }
//     {
//       id: 2,
//       name: "Փիղ",
//       type: "Խոտակեր",
//       habitat: "Աֆրիկա և Ասիա",
//       description: "Ցամաքային ամենամեծ կաթնասունը՝ հզոր կնճիթով։",
//       image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=500"
//     },
// {
//       id: 3,
//       name: "Գայլ",
//       type: "Գիշատիչ",
//       habitat: "Անտառներ և տափաստաններ",
//       description: "Խելացի և ոհմակով ապրող, դիմացկուն գիշատիչ կենդանի։",
//       image: "https://images.unsplash.com/photo-1588167056547-c183313da47c?w=500"
//     },
//     {
//       id: 4,
//       name: "Վագր",
//       type: "Գիշատիչ",
//       habitat: "Ասիայի ջունգլիներ",
//       description: "Կատվազգիների ամենամեծ ներկայացուցիչը՝ եզակի գծերով։",
//       image: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?w=500"
//     },
//     {
//       id: 5,
//       name: "Ընձուղտ",
//       type: "Խոտակեր",
//       habitat: "Աֆրիկայի սավաննաներ",
//       description: "Աշխարհի ամենաբարձրահասակ ցամաքային կենդանին։",
//       image: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=500"
//     },
//     {
//       id: 6,
//       name: "Արջ",
//       type: "Ամենակեր",
//       habitat: "Հյուսիսային անտառներ",
//       description: "Խոշոր և ուժեղ կենդանի, որը ձմռանը քուն է մտնում։",
//       image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=500"
//     },
//     {
//       id: 7,
//       name: "Պանդա",
//       type: "Խոտակեր",
//       habitat: "Չինաստանի լեռներ",
//       description: "Հազվագյուտ արջատեսակ, որը սնվում է հիմնականում բամբուկով։",
//       image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500"
//     },
//     {
//       id: 8,
//       name: "Աղվես",
//       type: "Ամենակեր",
//       habitat: "Անտառներ և դաշտեր",
//       description: "Ճարպիկ, խորամանկ և սուր լսողությամբ փոքր գիշատիչ։",
//       image: "https://images.unsplash.com/photo-1516934024742-b461fba47600?w=500"
//     },
//     {
//       id: 9,
//       name: "Զեբր",
//       type: "Խոտակեր",
//       habitat: "Աֆրիկա",
//       description: "Հայտնի է իր սև-սպիտակ գծերով, որոնք յուրահատուկ են ամեն առանձնյակի համար։",
//       image: "https://images.unsplash.com/photo-1501706362039-c06b2d715385?w=500"
//     },
//     {
//       id: 10,
//       name: "Արծիվ",
//       type: "Գիշատիչ",
//       habitat: "Լեռներ և ժայռեր",
//       description: "Հզոր թևերով և սուր տեսողությամբ երկնքի տիրակալը։",
//       image: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=500"
//     }
  ];

  return (
    <div className="app-container">

      <div className="cards-grid">
        {animals.map((animal) => (
          <AnimalCard
            key={animal.id}
            name={animal.name}
            type={animal.type}
            habitat={animal.habitat}
            description={animal.description}
            image={animal.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;