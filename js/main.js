// try... catch... finally...

try {
  callSomeFunc();
  console.log("End of try");
} catch (error) {
  console.log(`Error: ${error}`);
} finally {
  console.log("Finally!");
}
