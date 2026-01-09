import { useState } from 'react';
import './input.css'

const Calculator = () => {
    const [value, setValue] = useState(0);
    const [val, setVal] = useState(0);
    const [operator, setOperator] = useState(null);
    
    function handleNumber(num) {
        setVal(num);
    }
    
    function handleOperator(op) {
        setValue(val);
        setOperator(op);
        setVal(0);
    }
    
    function calculate() {
        let result;
        if (operator === '+') {
            result = value + val;
        } else if (operator === '-') {
            result = value - val;
        } else if (operator === '*') {
            result = value * val;
        } else if (operator === '/') {
            result = value / val;
        }
        setValue(result);
        setVal(0);
        setOperator(null);
    }
    
    return (
        <>
        <h2 className='text-5xl mb-2'>Result: {value}</h2>
        <h3 className='text-3xl mb-4'>Input: {val}</h3>
        <div className='flex flex-wrap max-w-xs'>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(7)}>7</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(8)}>8</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(9)}>9</p>
            <p className='w-16 h-16 bg-red-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => {setValue(0); setVal(0); setOperator(null)}}>AC</p>
            
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(4)}>4</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(5)}>5</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(6)}>6</p>
            <p className='w-16 h-16 bg-orange-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleOperator('/')}>/</p>
            
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(1)}>1</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(2)}>2</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(3)}>3</p>
            <p className='w-16 h-16 bg-orange-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleOperator('*')}>*</p>
            
            <p className='w-16 h-16 bg-orange-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleOperator('-')}>-</p>
            <p className='w-16 h-16 bg-amber-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleNumber(0)}>0</p>
            <p className='w-16 h-16 bg-orange-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={() => handleOperator('+')}>+</p>
            <p className='w-16 h-16 bg-green-500 rounded-2xl text-4xl text-center pt-1.5 mr-2 mb-2 cursor-pointer' onClick={calculate}>=</p>
        </div>
        </>
    )
}

export default Calculator;