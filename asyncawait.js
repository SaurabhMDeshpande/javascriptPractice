async function run() {
  const name = await firstFunction("Saurabh");
  secondFunction(name);
}
run();