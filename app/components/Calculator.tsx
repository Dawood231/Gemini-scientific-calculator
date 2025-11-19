"use client";
import React, { useState } from 'react';
import styles from './Calculator.module.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  const handleButtonClick = (value: string) => {
    if (value === 'AC') {
      setDisplay('0');
      setExpression('');
    } else if (value === 'C') {
      setDisplay(display.slice(0, -1) || '0');
      setExpression(expression.slice(0, -1));
    } else if (value === '=') {
      try {
        const sanitizedExpression = expression.replace(/\^/g, '**');
        const result = new Function('return ' + sanitizedExpression)();
        setDisplay(result.toString());
        setExpression(result.toString());
      } catch (error) {
        setDisplay('Error');
        setExpression('');
      }
    } else if (['sin', 'cos', 'tan', 'log', 'sqrt'].includes(value)) {
      try {
        const number = parseFloat(display);
        let result;
        switch (value) {
          case 'sin':
            result = Math.sin(number);
            break;
          case 'cos':
            result = Math.cos(number);
            break;
          case 'tan':
            result = Math.tan(number);
            break;
          case 'log':
            result = Math.log10(number);
            break;
          case 'sqrt':
            result = Math.sqrt(number);
            break;
          default:
            result = 'Error';
        }
        setDisplay(result.toString());
        setExpression(result.toString());
      } catch (error) {
        setDisplay('Error');
        setExpression('');
      }
    } else {
      if (display === '0' || display === 'Error') {
        setDisplay(value);
        setExpression(value);
      } else {
        setDisplay(display + value);
        setExpression(expression + value);
      }
    }
  };

  const buttons = [
    'sin', 'cos', 'tan', 'log',
    'sqrt', '^', '(', ')',
    'AC', 'C', '/', '*',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.'
  ];

  return (
    <div className={styles.calculator}>
      <div className={styles.display}>{display}</div>
      <div className={styles.buttons}>
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleButtonClick(btn)}
            className={
              (btn === '=' || btn === '0' || btn === '.') ? styles.spanTwo : ''
            }
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
