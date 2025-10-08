import './App.css';
import MiLista from '../lista/MiLista';
import Footer from '../footer/Footer';
import Header from '../header/Header';

function App() {
  return (
    <div className="App">
      <Header/>
        <h1>Hola mundo</h1>
        <h2>Este es mi primer componente react</h2>
          <div className='Parrafo'>
            <p>Bienvenido a mi aplicacion, esto fue creado con JavaScript en react</p>
            <MiLista titulo= "Personas" nombre1="Alberto" nombre2="Felix" nombre3="José" nombre4="Lucas"></MiLista>
            <MiLista titulo= "Personas" nombre1="Moisess" nombre2="Sergio" nombre3="Felipe" nombre4="Xurde"></MiLista>
            <MiLista titulo= "Personas" nombre1="Adrián" nombre2="Ainara" nombre3="Jorge" nombre4="Arturo"></MiLista>
          </div>
        <Footer/>
    </div>
  );
}

export default App;
