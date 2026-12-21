// async await is a syntactic sugar over promises.
//  It makes asynchronous code look and behave a little more like synchronous code. 
// This is where the async and await keywords come into play.

async function run() {
  const name = await firstFunction("Saurabh");
  secondFunction(name);
}
run();