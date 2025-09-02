function moveZeroes(arr){
    let idx=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]!==0){
            arr[idx]=arr[i];
            if(idx!==i){
                arr[i]=0
            }
            idx++;
        }
    }
    return arr;
}
console.log(moveZeroes([1,0,2,0,3,0,0,4]));