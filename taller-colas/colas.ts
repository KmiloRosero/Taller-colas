class Queue<T> {
  private elements: T[] = [];

  enqueue(element: T): void {
    this.elements.push(element);
  }

  dequeue(): T | null {
    return this.elements.shift() ?? null;
  }

  front(): T | null {
    return this.elements[0] ?? null;
  }

  rear(): T | null {
    return this.elements[this.elements.length - 1] ?? null;
  }

  size(): number {
    return this.elements.length;
  }

  isEmpty(): boolean {
    return this.elements.length === 0;
  }
}

class Pedido {
  private id: string;
  private cliente: string;
  private direccion: string;
  private peso: number;
  private prioridad: string;

  constructor(id: string, cliente: string, direccion: string, peso: number, prioridad: string) {
    this.id = id;
    this.cliente = cliente;
    this.direccion = direccion;
    this.peso = peso;
    this.prioridad = prioridad;
  }

  getId(): string { return this.id; }
  getCliente(): string { return this.cliente; }
  getDireccion(): string { return this.direccion; }
  getPeso(): number { return this.peso; }
  getPrioridad(): string { return this.prioridad; }
}

class RutaLogistica {
  private cola: Queue<Pedido>;
  private nombreRuta: string;

  constructor(nombreRuta: string, cola: Queue<Pedido>) {
    this.nombreRuta = nombreRuta;
    this.cola = cola;
  }

  mostrarEstado(): void {
    console.log("Ruta: " + this.nombreRuta);
    console.log("Total de pedidos en cola: " + this.cola.size());
    const primero = this.cola.front();
    const ultimo = this.cola.rear();
    if (primero) console.log("Proximo a entregar: [" + primero.getId() + "] - " + primero.getCliente());
    if (ultimo) console.log("Ultimo en cola: [" + ultimo.getId() + "] - " + ultimo.getCliente());
  }

  iniciarEntregas(): void {
    console.log("Iniciando entregas en la ruta: " + this.nombreRuta);
    console.log("--------------------------------------------------");
    let numeroPedido = 1;
    while (!this.cola.isEmpty()) {
      const pedido = this.cola.dequeue();
      if (pedido) {
        console.log("Entrega #" + numeroPedido);
        console.log("ID Pedido  : " + pedido.getId());
        console.log("Cliente    : " + pedido.getCliente());
        console.log("Direccion  : " + pedido.getDireccion());
        console.log("Peso       : " + pedido.getPeso() + " kg");
        console.log("Prioridad  : " + pedido.getPrioridad());
        console.log("Pedidos restantes: " + this.cola.size());
        console.log("--------------------------------------------------");
      }
      numeroPedido++;
    }
    console.log("Todas las entregas han sido completadas.");
  }
}

const colaPedidos = new Queue<Pedido>();
colaPedidos.enqueue(new Pedido("P001", "Juan Garcia",  "Calle 10 #23-45",  5.0, "alta"));
colaPedidos.enqueue(new Pedido("P002", "Maria Lopez",  "Carrera 7 #12-30", 2.5, "media"));
colaPedidos.enqueue(new Pedido("P003", "Carlos Ruiz",  "Avenida 6 #45-10", 8.0, "alta"));
colaPedidos.enqueue(new Pedido("P004", "Ana Martinez", "Calle 5 #67-89",   1.2, "baja"));
colaPedidos.enqueue(new Pedido("P005", "Luis Herrera", "Carrera 3 #11-22", 3.7, "media"));

const ruta = new RutaLogistica("Ruta Norte - Ciudad", colaPedidos);
ruta.mostrarEstado();
ruta.iniciarEntregas();