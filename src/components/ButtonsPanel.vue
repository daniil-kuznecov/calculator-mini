<template>
<div class="calculator">
  <div class="row">
    <img :src="Clean" class="btn clean-button" @click="cleanAll()" alt="Clean">
    <img :src="Delete" class="btn delete-button" @click="deleteLastNum()" alt="Delete">
    <img :src="Percent" class="btn percent-button" @click="setOperation('%')" alt="Percent">
    <img :src="Division" class="btn division-button" @click="setOperation('/')" alt="Division">
  </div>

  <div class="row">
    <button class="btn seven-button" @click="pressDigit(7)">7</button>
    <button class="btn eight-button" @click="pressDigit(8)">8</button>
    <button class="btn nine-button" @click="pressDigit(9)">9</button>
    <img :src="Multiply" class="btn" @click="setOperation('*')" alt="Multiply">
  </div>

  <div class="row">
    <button class="btn four-button" @click="pressDigit(4)">4</button>
    <button class="btn five-button" @click="pressDigit(5)">5</button>
    <button class="btn six-button" @click="pressDigit(6)">6</button>
    <img :src="Minus" class="btn" @click="setOperation('-')" alt="Minus">
  </div>

  <div class="row">
    <button class="btn one-button" @click="pressDigit(1)">1</button>
    <button class="btn two-button" @click="pressDigit(2)">2</button>
    <button class="btn three-button" @click="pressDigit(3)">3</button>
    <img :src="Plus" class="btn" @click="setOperation('+')" alt="Plus">
  </div>

  <div class="row">
    <button class="btn zero-button" @click="pressDigit(0)">0</button>
    <img :src="Equal" class="btn" @click="calculate()" alt="Equal">
  </div>
</div>
</template>

<script setup>

import Plus from '/public/icons-math/Plus.png'
import Percent from '/public/icons-math/Percent.png'
import Multiply from '/public/icons-math/Multiply.png'
import Minus from '/public/icons-math/Minus.png'
import Equal from '/public/icons-math/Equal.png'
import Division from '/public/icons-math/Division.png'
import Delete from '/public/icons-math/Delete.png'
import Clean from '/public/icons-math/Clean.png'
import { useCalculatorStore } from '../stores/calculator'

const calculator = useCalculatorStore()

const pressDigit = (num) => {
  calculator.appendNumber(num)
}

const cleanAll = () => {
  calculator.cleanAll()
}

const calculate = (action) => {
  calculator.calculate(action)
}

const setOperation = (op) => {
  calculator.setOperation(op)
}

const deleteLastNum = () => {
  calculator.deleteLastNum()
}

</script>

<style>

.calculator {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  background: rgb(204, 207, 255);
  border-radius: 15px;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  cursor: default;
}

.btn {
  width: 70px;
  height: 70px;
  border-radius: 30%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
}

.zero-button {
  flex: 1;
  border-radius: 35px;
}

.percent-button {
  border-radius: 50% !important;
}

</style>