//Hoisting basically means: before your code starts executing line by line, JavaScript first scans the file 
// and sets up the declared names in memory. So the identifiers come first conceptually, before the line 
// where you wrote them. But important detail: the initialization doesn’t jump up. 
// That’s why var appears as undefined, while let/const can throw if you touch them too early. 
// That’s the clean way to say it.