/*************Test******************/
var test = require('unit.js');
var str = 'AWS, codepipeline!';

if (test.string(str).startsWith('AWS')) {
  console.log('Passed');
}
/***********************************/
