For 'reasons' this project was created in am unusual sequence.

(it is assumed that node and npm are already installed)

1. The sources were added (roman.js, roman.test.js)
2. Jest was installed `npm install --save-dev jest`
3. An npm project was initiated `npm init --yes`
4. The scripts section of `package.json` was modified thus
```
  "scripts": {
    "test": "jest roman.test.js"
  },
```

This allows the jest testing to be launched with `> npm test`

