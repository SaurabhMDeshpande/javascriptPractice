class User {
    // private variable
  #name;

  constructor(name) {
    this.#name = name;
  }

  greet() {
    return `Hi, ${this.#name}`;
  }
}

const u = new User("Saurabh");
u.greet();

// Object literal: no class required
const directUser = { name: "Saurabh", greet() { return `Hi, ${this.name}`; } };


//Java code
// class User {
//     private final String name;

//     User(String name) {
//         this.name = name;
//     }

//     String greet() {
//         return "Hi, " + name;
//     }
// }

// User u = new User("Saurabh");
// u.greet();