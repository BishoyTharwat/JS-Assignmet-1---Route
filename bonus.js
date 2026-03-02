//Part3
// Q1:
/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {
    let currentValue = init
    let originaValue = init
    let counter = {
        increment: ()=> currentValue= currentValue + 1,
        reset: () => currentValue= originaValue,
        decrement: ()=> currentValue= currentValue - 1
    }
    return counter
};
/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */