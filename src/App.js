import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [moves, setMoves] = useState(0);
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState([]);
  const [isFlipped, setFlipped] = useState(new Set());
  const compardValue = [];

  useEffect(() => {
    var id = Math.floor(Math.random() * 151) + 1;
    var pokemonListitems = [];
    while (pokemonListitems.length < 16) {
      var pokemonListItem = { id: id, image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` };
      pokemonListitems.push(pokemonListItem);
      pokemonListitems.push(pokemonListItem);
      id = Math.floor(Math.random() * 151) + 1;
    }
    setPokemonList(fisherYatesShuffle(pokemonListitems));
  }, []);

  const selectedCard = (pokemon) => {
    setMoves(moves + 1);
    if(moves / 2 == 0){
      setMoves(moves + 1);
    }

    if (selectedPokemon.length < 2) {
      setSelectedPokemon([...selectedPokemon, pokemon]);
    } else {
      setSelectedPokemon([]);
    }
  }

  const resetGame = () => {
    setSelectedPokemon([]);
    setMoves(0);
    setFlipped(false);
  }

  const handleFlip = (id) => {
      var pokemonID = pokemonList[id].id;
      compardValue.push(pokemonID);
      console.log("compardValue", compardValue);
      
      const flag = new Set(isFlipped);
      if(flag.has(id) ){
        flag.delete(id);
      } else {
        flag.add(id);
      }
      setFlipped(flag);
      console.log("pokemonID", pokemonID);
      console.log("id", id);
  };

  function fisherYatesShuffle(arr) {
  	for (let i = arr.length - 1; i > 0; i--) {
    	const j = Math.floor(Math.random() * (i + 1));
    	[arr[i], arr[j]] = [arr[j], arr[i]];
  	}
  	return arr;
  }

  return ( 
    <div className="App"> 
      <header className="App-header">
        <h1>Gotta Catch 'Em All!</h1>
        <p>Number of Moves: {moves}</p>
        <div className="card-container grid grid-cols-4 gap-4">
          {pokemonList.map((pokemon, index) => (
            <div key={index}
                className={`flip-card ${
                  isFlipped.has(index) ? "flipped" : ""
                }`}
            >
                <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <button key={index} className="flip-button" onClick={() => handleFlip(index)}>?</button>
                    </div>
                    <div className="flip-card-back">
                        <img key={index} src={pokemon.image} alt={pokemon.id} onClick={() => selectedCard(pokemon)} />
                    </div>
                </div>
            </div>
          ))}
        </div>
        <button onClick={resetGame}>Reset</button>
      </header>
    </div>
  );
}

export default App;
