class ATM extends BankAccount {


    constructor(accountHolder,balance,pin,cardNumber){
        super(accountHolder,balance,pin,cardNumber);
    }


    authenticate(){
        let givenCard = document.getElementById("card").value;
        let givenPin = document.getElementById("pin").value;

        if(givenCard != this.cardNumber){
            return "Invalid Card number";
        }
        if(givenPin != this.pin){
            return "incorrect pin";
        }
        return "Authenticated";
    }

    withdraw(amount){
        let auth = this.authenticate();

        if(auth != "Authenticated"){
            return auth;
        }

        if (amount > this.balance) {
            return "Insufficient balance";
        }

        this.balance -= amount;
        return `Withdrawn ${amount}. Remaining balance is ${this.balance}`;
    }

    deposit(amount) {
        let auth = this.authenticate();
        if(auth != "Authenticated"){
            return auth;
        }
        return super.deposit(amount);
    }

    checkBalance() {
        let auth = this.authenticate();
        if(auth != "Authenticated"){
            return auth;
        }
        return super.checkBalance();
    }
}

// Global scope initialization
let atmInstance = new ATM("John Doe", 1000, "1234", "1234567890");

function display(message) {
    document.getElementById("output").innerText = message;
}

function handleWithdraw() {
    let amount = parseFloat(document.getElementById("amount").value);
    if(isNaN(amount)) {
        display("Please enter a valid amount");
        return;
    }
    let message = atmInstance.withdraw(amount);
    display(message);
}

function handleDeposit() {
    let amount = parseFloat(document.getElementById("amount").value);
    if(isNaN(amount)) {
        display("Please enter a valid amount");
        return;
    }
    let message = atmInstance.deposit(amount);
    display(message);
}

function handleCheckBalance() {
    let message = atmInstance.checkBalance();
    display(message);
}