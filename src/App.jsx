import { useState } from "react"
import Menu from "./components/Menu"
import Categorias from "./components/Categorias"
import menuDados from "./data/dados"

// obtém todas as categorias do menu, adicionando "todos" no inicio
const todasCategorias=["todos",...new Set(menuDados.map((item)=>item.categoria))];

function App() {

  const [menuItems, setMenuItems]=useState(menuDados);
  const [categorias]=useState(todasCategorias);


const filtrarItems = (categoria)=>{
  if(categoria === "todos"){
    setMenuItems(menuDados);
  }else{
    const novoItem = menuDados.filter((item)=>item.caegoria === categoria)
    setMenuItems(novoItem);
  }
}


  return (
    <div>
      <header>
        <div>
          <h1>Cardapio Loja</h1>
          <div></div>
        </div>
      </header>
      <main>
        <section>
          <Categorias categorias={categorias} filtroItems={filtrarItems}/>
          <Menu items={menuItems}/>
        </section>
      </main>
      <footer>
        <p>&copy;  2025- todos os direitos reservados</p>
      </footer>
      
    </div>
  )
}

export default App
