const getArrayDepth = arr => {
    if(!Array.isArray(arr)) return 0

    let maxDepth = 0;
    for(let element of arr){
        const currentElement = getArrayDepth(element);
        // if(currentElement > maxDepth) maxDepth = currentElement
        maxDepth = currentElement > maxDepth ? currentElement: maxDepth
    }
    return maxDepth + 1 ;
}

const flattenArray = (arr) => {
    return arr.flat()
}
console.log(getArrayDepth([2,3,[4,[6,7],7],9]));
console.log(flattenArray([2,3,[4,[6,7],7],9]));
