const productos = [
    {
      nombre: 'Repollo Verde',
      descripcion: 'Repollo 👍.',
      precio: 130000.00,
      imagen: 'img1.jpg'
    },
    {
      nombre: 'Melon africano',
      descripcion: 'Salvaje, inteligente, crece con dificultad, fuerte y duradero.',
      precio: 40000.00,
      imagen: 'img2.jpg'
    },
    {
      nombre: 'Sandia sueca',
      descripcion: 'Destaca por su corpulencia fuerte y atlética, toque de distinción y elegancia.',
      precio: 70000.00,
      imagen: 'img3.jpg'
    },
    {
      nombre: 'Pelapop',
      descripcion: 'Fuerte, listo y adorable.',
      precio: 60000.00,
      imagen: 'img4.jpg'
    }
  ];
  
  const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
  }
  
  window.onload = renderizarCatalogo;
  