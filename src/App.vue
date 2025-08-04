<template>
  <Header />
  <div class="container">
    <Balance :total="total"/>
    <IncomeExpense />
    <TransactionList :transactions="transactions"/>
    <AddTransaction />
  </div>
</template>


<script setup>
import { ref, computed } from 'vue';

import Header from './components/Header.vue';
import Balance from './components/Balance.vue';
import IncomeExpense from './components/IncomeExpense.vue';
import TransactionList from './components/TransactionList.vue';
import AddTransaction from './components/AddTransaction.vue';


 const transactions=  ref([
      // Example transactions
      { id: 1, text: 'Cash', amount: -400 },
      { id: 2, text: 'Paycheck', amount: 800 },
      { id: 3, text: 'Book', amount: -20 },
      { id: 4, text: 'Food', amount: -50 },
      { id: 5, text: 'Salary', amount: 10 },
    ]
  )

const total = computed(() => {
  return transactions.value.reduce((acc, transaction) => acc + transaction.amount, 0);
});
</script> 