import './App.css';
import Card from "./componentes/Card";

function App() {
  return (
    <div>
      <Card 
        titulo="ParaNorman"
        capa="https://i.pinimg.com/736x/46/70/9d/46709dbe527fcf6e48e06ef0cabf5066.jpg"
        genero="Horror/Familia"
        ano="2012"
        nota="9.5"
      />

      <Card 
        titulo="Coraline"
        capa="https://i.pinimg.com/736x/22/b3/1b/22b31b1bcf3aeb7078bf37e249543183.jpg"
        genero="Horro/Familia"
        ano="2009"
        nota="9"
      />

      <Card 
        titulo="X-men"
        capa="https://i.pinimg.com/1200x/8c/e6/3e/8ce63eca9cbcfe022c9958c4f7334194.jpg"
        genero="Ação/Ficcção Cientifica"
        ano="2000"
        nota="8.7"
      />
    </div>
  );
}

export default App;