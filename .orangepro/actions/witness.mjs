const { withoutBase } = await import(process.cwd() + "/src/index.ts");
console.log(JSON.stringify({ result: withoutBase("/legacy//evil.com", "/legacy") }));
