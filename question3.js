function countProperties(obj){
    let count=0;
    function nestedProperties(current){
        for(let key in current){
            if(current.hasOwnProperty(key)){
                count++;
                if(typeof current[key]=='object' && current[key]!==null){
                    nestedProperties(current[key]);
                }
            }
        }
    }
    nestedProperties(obj);
    return count;
}
console.log(countProperties({ a: 1, b: { c: 2, d: 3 }, e: 4 }))