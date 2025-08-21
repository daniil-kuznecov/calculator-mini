<template>
	<div class="current-value">
		<div class="current-value-inner">
		{{ calculator.currentValue }}
	</div>
	</div>
</template>

<script setup>

import { useCalculatorStore } from '../stores/calculator'

const calculator = useCalculatorStore()

</script>

<style>

	.current-value {
		width: 358px;
		height: 80px;
    border: 3px solid black;
		border-radius: 15px;
    margin-top: 150px;
    margin-bottom: 10px;
		background: rgb(255, 255, 255);
		display: flex;
		justify-content: flex-end;
		align-items: center;
	}

	.current-value-inner {
		padding-right: 10px;
    text-align: right;
    width: 100%;
    box-sizing: border-box;
	}

</style>