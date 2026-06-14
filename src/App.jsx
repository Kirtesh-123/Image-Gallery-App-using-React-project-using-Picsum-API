import axios from 'axios';
import { useEffect, useState } from 'react';

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);


  async function getData() {
    try {
      setLoading(true);
      setUserData([]) //page clear ke liye
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=5`,
      );
      setUserData(response.data);
      console.log(response.data);
      
    } catch (error) {
      console.log('error aa gaya', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="p-20 ">
      <div className="flex items-center justify-center mb-20 font-bold text-3xl">
        <h1>Your Data is Here</h1>
         {loading && <h1>Loading...</h1>}
      </div>

      <div className="flex flex-wrap gap-5 rounded-full ">
        {userData.map((elem, id) => {
          return (
            <div className="" key={id}>
              <a href={elem.url}>
                <img
                  className="w-80 h-60 object-cover rounded-2xl"
                  src={elem.download_url}
                  alt={elem.author}
                />
              </a>
              <h1 className="flex justify-center font-bold text-xl items-center text-center mt-3.5">
                {elem.author}
              </h1>
            </div>
          );
        })}
      </div>
      <hr />
      <hr />

      <div className="flex justify-center gap-6 items-center p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
          className="bg-amber-300 cursor-pointer active:scale-80 text-black rounded-4xl px-4 py-3 w-full ">
          prev
        </button>
        <button
          onClick={() => {
            setIndex(index + 1);
          }}
          className="bg-amber-300 cursor-pointer active:scale-80 text-black rounded-4xl px-4 py-3 w-full">
          next
        </button>
      </div>
    </div>
  );
};

export default App;
