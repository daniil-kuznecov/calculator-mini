import { defineStore } from 'pinia'

export const useCalculatorStore = defineStore('calculator', {
    state: () => ({
        displayValue: '0',
        lastOperation: null,
        memory: 0,
        currentValue: '0',
        previousValue: null,
        operation: null,
        shouldResetScreen: false,
    }),
    actions: {
        cleanAll() {
            this.currentValue = '0'
            this.previousValue = null
            this.operation = null
            this.shouldResetScreen = false
            this.displayValue = '0'
        },
        setDisplay(value) {
            this.displayValue = value
            this.currentValue = value
        },
        calculate() {
            const prev = Number(this.previousValue)
            const cur = Number(this.currentValue)
            let result
            switch (this.operation) {
                case '+':
                    result = prev + cur
                    break
                case '-':
                    result = prev - cur
                    break
                case '*':
                    result = prev * cur
                    break
                case '/':
                    if (cur === 0) {
                        alert('Ты даун?')
                    }
                    result = prev / cur
                    break
                case '%':
                    result = prev % cur
                    break
            }
            this.currentValue = result.toString()
            this.displayValue = this.currentValue
            this.operation = null
            this.previousValue = null
            this.shouldResetScreen = true
        },
        appendNumber(num) {
            if (this.shouldResetScreen) {
                this.currentValue = num.toString()
                this.shouldResetScreen = false
                return
            }
            if (this.currentValue === '0') {
                this.currentValue = num.toString()
            } else {
                this.currentValue += num.toString()
            }
            this.displayValue = this.currentValue
        },
        setOperation(op) {
            if (this.operation !== null) {
                this.calculate()
            }
            this.previousValue = Number(this.currentValue)
            this.operation = op
            this.shouldResetScreen = true
        },
        deleteLastNum() {
            this.currentValue = this.currentValue.slice(0, -1)
        },
    },
})