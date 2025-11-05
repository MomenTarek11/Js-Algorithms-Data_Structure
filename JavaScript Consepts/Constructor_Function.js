// Constructor Function is a special type of function that is used to create objects.
// It is called with the 'new' keyword and it initializes the properties of the object.
var Person = function (name, yearOfBirth, job) {
  this.name = name;
  this.yearOfBirth = yearOfBirth;
  this.job = job;
  this.calculateAge = () => {
    const currentYear = new Date().getFullYear();
    return currentYear - this.yearOfBirth;
  };
};
var momen = new Person("Momen", 2001, "Developer");
console.log(momen.calculateAge());
