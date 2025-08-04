<template>
    <h3>History</h3>
      <ul id="list" class="list">
        <li 
          v-for="transaction in transactions" 
          :key="transaction.id"
          :class="{'minus': transaction.amount < 0, 'plus': transaction.amount > 0}"
        >
          {{ transaction.text}} 
          <span>${{ transaction.amount}}</span>
          <button class="delete-btn">x</button>
        </li>
      </ul>
</template>

<script>
export default {
  setup() {
    const transactions=  [
        // Example transactions
        { id: 1, text: 'Cash', amount: -400 },
        { id: 2, text: 'Paycheck', amount: 800 },
        { id: 3, text: 'Book', amount: -20 },
        { id: 4, text: 'Food', amount: -50 },
        { id: 5, text: 'Salary', amount: 1500 },
      ]
      
    return {transactions}
  }
}
</script>