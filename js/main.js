const students = [
  { name: "Оля", scores: [70, 80, 90], participated: true },
  { name: "Петро", scores: [60, 45, 70], participated: false },
  { name: "Ірина", scores: [85, 90, 92], participated: true },
  { name: "Сергій", scores: [75, 78, 80], participated: false },
  { name: "Анна", scores: [55, 65, 58], participated: true }
];
const studentsSeredniBall = students.map(function(obj){
    let SeredniBall = obj.scores.reduce((acc,num) => acc + num)
    return  {
        name: obj.name,
        averageScore: Math.round(SeredniBall / obj.scores.length),
        participated: obj.participated,
        scores: obj.scores
    }
})

const studentsCategory = studentsSeredniBall.map(function(obj){
    if(obj.averageScore >= 90) {
        return {
            name: obj.name,
            averageScore: obj.averageScore,
            participated: obj.participated,
            category: 'Відмінник',
            scores: obj.scores
        }
    }
        if(obj.averageScore >= 75 && obj.averageScore < 90) {
        return {
            name: obj.name,
            averageScore: obj.averageScore,
            participated: obj.participated,
            category: 'Добре',
            scores: obj.scores
        }
    }
        if(obj.averageScore >= 60 && obj.averageScore < 75) {
        return {
            name: obj.name,
            averageScore: obj.averageScore,
            participated: obj.participated,
            category: 'Задовільно',
            scores: obj.scores
        }
    }
        if(obj.averageScore < 60) {
        return {
            name: obj.name,
            averageScore: obj.averageScore,
            participated: obj.participated,
            category: 'Потрібно покращити',
            scores: obj.scores
        }
    }
})

studentsCategory.forEach(function(obj){
    if(obj.participated === true && obj.averageScore <= 95){
        obj.averageScore = obj.averageScore + 5
    }
    obj.scores.some(function(item){
    if(item < 50) {
        obj.averageScore *= 0.9
    }
    else {
        obj.penalty = "false";
    }
    })
    delete obj.scores;
    return 
},0)


console.log(studentsCategory)