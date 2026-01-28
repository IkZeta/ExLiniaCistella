class Producte {
  constructor(descripcio, preu) {
    this.descripcio = descripcio;
    this.preu = parseFloat(preu);
  }

  toString() {
    return this.descripcio;
  }
}

class LiniaCistella {
  constructor(producte, quantitat) {
    this.producte = producte;
    this.quantitat = parseInt(quantitat, 10);
  }

  subtotal() {
    return this.producte.preu * this.quantitat;
  }

  mostrarLiniaCistella() {
    // Quantitat X Producte (preu €) = Total€
    return `${this.quantitat} X ${this.producte.descripcio} (${this.producte.preu}€) = ${this.subtotal()}€`;
  }
}

class Cistella {
  constructor() {
    this.productes = []; // Array de LiniaCistella
  }

  afegirProducte(producte, quantitat) {
    const linia = new LiniaCistella(producte, quantitat);
    this.productes.push(linia);
  }

  mostrarCistella() {
    let total = 0;

    this.productes.forEach((linia) => {
      console.log(linia.mostrarLiniaCistella());
      total += linia.subtotal();
    });

    console.log(`Total: ${total}€`);
  }
}
