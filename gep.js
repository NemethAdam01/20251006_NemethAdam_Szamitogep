export class Gep {
    
    constructor(memoria = 1024, pow = false) {
        this.memoria = memoria
        this.pow = pow
    }
    kapcsol(){
       if (this.pow == true) {
        this.pow = false
       }
       if (this.pow == false) {
        this.pow = true
       }
    }
    programMasol(meret)
    {
        this.memoria -= meret
        if(this.pow == true && this.memoria > 0){
             return true}
        if(this.pow == true && this.memoria <= 0) 
            {
                return false}
    }
}