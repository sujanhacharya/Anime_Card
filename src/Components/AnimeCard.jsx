import demonSlayer from '../assets/Demon Slayer.webp'
const   AnimeCard = () =>  {
  const name ="One piece";
  const rating="9.6";
   return (
    <>
    <div className='anime'>
    <h1>Anime Card</h1>
    <h3>Name:{name}</h3>
    </div>
    <img src={demonSlayer} className='center-img'/>
    <div className='card'>
    <h3>Rating:{rating}</h3>
    <button>Watch Now</button>
    </div>



    </>
   );
}
export  default AnimeCard