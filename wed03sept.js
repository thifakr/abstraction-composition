// Latihan 1 Abstrak
class Animal {
    constructor() {
        if (new.target === Animal) {
            throw new Error("Animal adalah abstract class, tidak bisa diinstansiasi!");
        }
    }

    makeSound() {
        throw new Error("Harus diimplementasikan di subclass!");
    }
}

class Dog extends Animal {
    makeSound() {
        return "Woof!";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Meow!";
    }
}

let d = new Dog();
console.log(d.makeSound()); 

// let a = new Animal(); 

// latihan 2 composition
class Engine {
    start() {
        console.log("Mesin dinyalakan!");
    }
}
class GPS {
    navigasi() {
        console.log("Navigasi....");
    }
}
class Car {
    constructor() {
        this.engine = new Engine;
        this.GPS = new GPS;
    }

    drive() {
        this.engine.start();
        this.GPS.navigasi();
        console.log("Mobil jalan...");
    }
}

let car = new Car();
car.drive();