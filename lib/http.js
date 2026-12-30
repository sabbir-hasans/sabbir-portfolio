export const fail = (status, message) => Object.assign(new Error(message), { status });

// Wraps an API handler so every error becomes a short JSON message.
export const handle = (fn) => async (request, context) => {
  try {
    return await fn(request, context);
  } catch (err) {
    if (err.status) return Response.json({ message: err.message }, { status: err.status });
    console.error(err);
    return Response.json({ message: 'Something went wrong on the server' }, { status: 500 });
  }
};
