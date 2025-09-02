function mergeUniqueSortedArrays(arr1,arr2){
    let i=0,j=0;
    const res=[];
    while(i<arr1.length && j<arr2.length){
        if(arr1[i]<arr2[j]){
            addUnique(res,arr1[i]);
            i++
        }
        else if (arr1[i]>arr2[j]){
            addUnique(res,arr2[j]);
            j++;
        }else{
            addUnique(res,arr1[i]);
            i++;
            j++;
        }
    }
    while(i<arr1.length){
            addUnique(res,arr1[i]);
            i++;
    }
    while(j<arr2.length){
            addUnique(res,arr2[j]);
            j++;
    }
    return res;
}
function addUnique(res,value){
    if(res.length===0 || res[res.length-1]!==value){
        res.push(value)
    }
}

console.log(mergeUniqueSortedArrays([1, 2, 3, 4, 5],[2, 4, 6, 8]))