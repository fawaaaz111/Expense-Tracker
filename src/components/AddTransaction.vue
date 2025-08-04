<template>
    <h3>Add new transaction</h3>
      <form id="form" @submit.prevent="onSubmit">
        <div class="form-control">
          <label for="text">Text</label>
          <input type="text" id="text" v-model="text" placeholder="Enter text..." />
        </div>
        <div class="form-control">
          <label for="amount"
            >Amount <br />
            (negative - expense, positive - income)</label
          >
          <input type="text" id="amount" v-model="amount" placeholder="Enter amount..." />
        </div>
        <button class="btn">Add transaction</button>
      </form>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from 'vue-toastification';

const text = ref('');
const amount = ref(0);
const toast = useToast();

const onSubmit = () => {
  if (!text.value || !amount.value) {
    toast.error('Please add text and amount');
    return;
  }


  console.log(`Text: ${text.value}, Amount: ${amount.value}`);

  text.value = '';
  amount.value = 0;
  toast.success('Transaction added successfully');
}

</script>