class Musica{
    constructor(){
        this.notas = [
            {
                "C":131,"C#":138,
                "Db":138,"D":147,"D#":155,
                "Eb":155,"E":165,
                "F":174,"F#":185,
                "Gb":185,"G":196,"G#":208,
                "Ab":208,"A":220,"A#":133,
                "Bb":133,"B":247,
            },
            {
                "C":262,"C#":277,
                "Db":277,"D":293,"D#":311,
                "Eb":311,"E":329,
                "F":349,"F#":369,
                "Gb":369,"G":391,"G#":415,
                "Ab":415,"A":440,"A#":466,
                "Bb":466,"B":493,
            },
            {
                "s": 0
            }
        ];
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();  
    }
    tocar(nota,t){
        let osc = this.ctx.createOscillator();
        let gainNode = this.ctx.createGain();
        gainNode.gain.value = 0.01; 
        // admite: sine, square, sawtooth, triangle
        osc.type = 'sawtooth'; 
        osc.frequency.value = nota;
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + t);
    }
}

let musica = new Musica();