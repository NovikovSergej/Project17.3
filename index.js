/*
    ДЗ 17.3. Клас "Банківський рахунок"

    Створіть клас BankAccount, який буде представляти банківський рахунок.
    Додайте властивість балансу та методи для внесення та зняття грошей.
*/


class BankAccount {
  constructor(initialBalance) {
    this.balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
    } else {
      console.log("Сума внеску повинна бути більше 0");
    }
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Недостатньо коштів на рахунку");
    } else if (amount <= 0) {
      console.log("Сума зняття повинна бути більше 0");
    } else {
      this.balance -= amount;
    }
  }

  getBalance() {
    return this.balance;
  }
}

const account1 = new BankAccount(1000);

console.log(account1.getBalance());

account1.deposit(500);

console.log(account1.getBalance());

account1.withdraw(200);

console.log(account1.getBalance());
