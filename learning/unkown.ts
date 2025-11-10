function process (val : unknown) {
    //uknown forces type checking before using the value
    if (typeof val === 'object' && !! val && 'log' in val && typeof val.log === 'function') {
        val.log()
    }
   
}