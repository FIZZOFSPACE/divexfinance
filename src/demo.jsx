function App() {
  const [message, setMessage] = useState('');

  const [location, setLocation] = useState('ihiala');
  let apiKey = '88e1187eecef4317b0491644251008';
  let url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

  function weather() {
    fetch(url)
    .then(resp => resp.json())
    .then(result => {
      let r = result.current;
      Object.entries(r).forEach(([key, value]) => {
        console.log(key+' '+value);
      });
      let celcius = r['temp_c'];
      setMessage(celcius+'*C');

    })
    .catch(err => {
      console.error('Error ferching data', err)
    })
  }

  useEffect(() => {
    weather();
  }, [])

function changeMessage() {
  let time = new Date().getHours()
  if (time > 0 && time < 12) {
    setMessage('good morning')
  } else if (time >= 13 && time <= 17) {
    setMessage('good afternoon')
  } else if (time >= 18 && time <= 21) {
    setMessage('good evening')
  } else if (time >= 22 && time <= 24) {
    setMessage('good night')
  }else {
    setMessage('no')
  }

     let hour= new Date().toLocaleTimeString();
  // let time = new Date().getHours();
  // setMessage(time);
}

  return (
    <>
       <div style={{ padding: '20px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>The weather in {location} currently is {message}</h1>
      <input type="text" onChange={(e) => setLocation(e.target.value)} />
      <button onClick={weather}>Click Me</button>
    </div>
    </>

  )
}

function App() {
  const [message, setMessage] = useState("");
  const [recipe, setRecipe] = useState("rice");
  let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipe}`;

  function food() {
    fetch(url)
      .then((resp) => resp.json())
      .then((result) => {
        let r = result.meals[0];
        Object.entries(r).forEach(([key, value]) => {
          console.log(key + " " + value);
        });
        let diet = r["strMeal"];
        setMessage(diet);
        let ingredient = r["strInstructions"];
        setMessage(ingredient);
      });
  }
  return (
    <>
      <Nav />

      <div
        style={{ padding: "20px", fontFamily: "Arial", textAlign: "center" }}
      >
        <h1>
          the food recipe for {recipe} is {message}
        </h1>
        <input type="text" onChange={(e) => setRecipe(e.target.value)} />
        <button onClick={food}>Click Me</button>
        <Footer />
      </div>
    </>
  );
}



function App() {

  const [count, setCount] = useState(0);
  function order() {
   setCount(count + 1) 
  }
  return (
    <div>
      <p>Orders: {count}</p>
      <button type="button" onClick={order}>buy</button>
      <Footer />
      <Nav/>
    </div>
  )
}