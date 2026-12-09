// Exercise: Implement a small transducer pipeline.
// A transducer transforms a reducing function; avoid intermediate arrays.

const mapT = project => reducer => (acc, value) => reducer(acc, project(value));
const filterT = predicate => reducer => (acc, value) => predicate(value) ? reducer(acc, value) : acc;
const composeT = (...transforms) => reducer => transforms.reduceRight((r, t) => t(r), reducer);

function transduce(transform, reducer, initial, values) {
  const step = transform(reducer);
  return values.reduce(step, initial);
}

const sum = (a, b) => a + b;
const pipeline = composeT(mapT(x => x * 3), filterT(x => x % 2 === 0));
console.assert(transduce(pipeline, sum, 0, [1, 2, 3, 4]) === 18);
