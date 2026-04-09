
interface ProductoAPI{
    id: number,
    title: string,
    slug: string,
    price: number,
    description: string;
    category: {
        id: number;
        name: string;
        image: string;
        slug?:string
    };
    images: string[];
    creationAt: string;
    updatedAt: string;
}



async function obtenerProducto(idProducto: number):Promise<ProductoAPI> {
const url = `https://api.escuelajs.co/api/v1/products/${idProducto}`;
const response = await fetch(url);
const data:ProductoAPI = await response.json();
return data; 
}

// La función el título del producto
async function obtenerTitulo(idProducto: number): Promise<string> {
const producto = await obtenerProducto(idProducto);
return producto.title;
}

// La función de prueba
async function test(idProducto: number) {
const tituloProducto = await obtenerTitulo(idProducto);
console.log("El título del producto es:",  tituloProducto);
}


test(4);