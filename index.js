const numbers = [4, 0, 1, -2, 3];

function solution(array){
    return array.map((_,i)=>(
        (array[i-1]??0) + (array[i] + (array[i+1] ?? 0))
    ))
}

solution(numbers);