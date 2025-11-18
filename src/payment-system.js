/* eslint-disable max-classes-per-file */

class Payment {
constructor(amount,recipient){
[this.amount,this.recipient,this.status]=[amount,recipient,"pending"]
}
getDetails(){
  return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
}
process(){
  this.status='completed'
  return `Payment of $${this.amount} to ${this.recipient} completed`
}
}

class CreditCardPayment extends Payment {
  constructor(amount,recipient,code){
    super(amount,recipient)
    this.cardNumber=code
  }
  getDetails(){
  return `${super.getDetails()} (Card: ****${this.cardNumber.slice(this.cardNumber.length-4)})`
}
process(){
  this.status='completed'
  return `${super.process()} via Credit Card ****${this.cardNumber.slice(this.cardNumber.length-4)}`
}
}

class PayPalPayment extends Payment {
constructor(amount,recipient,email){
    super(amount,recipient)
    this.email=email
  }
  getDetails(){
  return `${super.getDetails()} (PayPal: ${this.email})`
}
process(){
  this.status='completed'
  return `${super.process()} via PayPal (${this.email})`
}

}



const processPayments = (payments) => {
return payments.reduce((acc,val)=>{
console.log (val.process());
console.log(val.getDetails());
return val.amount+acc
},0)
};
const testPayment = () => {
  const payments = [
    new CreditCardPayment(250, 'Tech Store', '1234-5678-9012-3456'),
    new PayPalPayment(75, 'Online Course', 'user@email.com'),
    new Payment(100, 'Acme Corp'),
  ];

  const total = processPayments(payments);
  console.log(total);
};



module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
