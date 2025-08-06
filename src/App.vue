<template>
  <Header />
  <div class="container">
    <Balance :total="+total"/>
    <IncomeExpense :income="+income" :expense="+expense"/>
    <TransactionList 
      :transactions="transactions"
      @transactionDeleted="handleTransactionDeleted"
    />
    <AddTransaction @transactionSubmitted="handleTransactionSubmitted"/>
  </div>
</template>


<script setup>
import { ref, computed, onMounted } from 'vue';

import Header from './components/Header.vue';
import Balance from './components/Balance.vue';
import IncomeExpense from './components/IncomeExpense.vue';
import TransactionList from './components/TransactionList.vue';
import AddTransaction from './components/AddTransaction.vue';

import { useToast } from 'vue-toastification';
const toast = useToast();

onMounted(() => {
  const savedTransactions = localStorage.getItem('transactions');
  if (savedTransactions) {
    transactions.value = JSON.parse(savedTransactions);
  }

  toast.info('Welcome to the Expense Tracker!');
});
// Get List
 const transactions=  ref([
      // Example transactions
      // { id: 1, text: 'Cash', amount: -400 },
      // { id: 2, text: 'Paycheck', amount: 800 },
      // { id: 3, text: 'Book', amount: -20 },
      // { id: 4, text: 'Food', amount: -50 },
      // { id: 5, text: 'Salary', amount: 10 },
    ]
  )

// Get Total
const total = computed(() => {
  return transactions.value.reduce((acc, transaction) => acc + transaction.amount, 0);
});

// Get Income
const income = computed(() => {
  return transactions.value
    .filter(transaction => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0)
    .toFixed(2);
});

// Get Expense
const expense = computed(() => {
  return transactions.value
    .filter(transaction => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0)
    .toFixed(2);
});

// Add transaction
const handleTransactionSubmitted = (transactionData) => {
  transactions.value.push({
    id: transactions.value.length + 1, // Simple ID generation
    ...transactionData
  });

  saveTransactionsToLocalStorage();
  toast.success('Transaction added successfully');
}

// Delete transaction
const handleTransactionDeleted = (id) => {
  transactions.value = transactions.value.filter(transaction => transaction.id !== id);

  saveTransactionsToLocalStorage();
  toast.success('Transaction deleted successfully');
}

// Save to localStorage
const saveTransactionsToLocalStorage = () => {
    localStorage.setItem('transactions', JSON.stringify(transactions.value));
}
</script> 