# Repro for issue 11659

## Steps to reproduce

### using node v26.14.0 - does not work with HTTPS_PROXY

1. Run `node proxy.js` - simulate a proxy
2. Switch to `node v26.14.0`

```
$ node -v
v26.14.0
```

3. In a new terminal, run `HTTPS_PROXY=http://127.0.0.1:8888 firebase projects:list`

```
$ HTTPS_PROXY=http://127.0.0.1:8888 firebase projects:list
✖ Preparing the list of your Firebase projects

Error: Failed to list Firebase projects. See firebase-debug.log for more info.
```

### using node 24.18.0 - works with HTTPS_PROXY

1. Run `node proxy.js` - simulate a proxy
2. Switch to `node v24.18.0`

```
$ node -v
v24.18.0
```

3. In a new terminal, run `HTTPS_PROXY=http://127.0.0.1:8888 firebase projects:list`

```
$ HTTPS_PROXY=http://127.0.0.1:8888 firebase projects:list
✔ Preparing the list of your Firebase projects

<OMITTED>

15 project(s) total.
```

### Notes

Testing out the PR - https://github.com/firebase/firebase-tools/pull/11660

### using node v26.14.0

1. Run `node proxy.js` - simulate a proxy
2. Switch to `node v26.14.0`

```
$ node -v
v26.14.0
```

3. Run `$ HTTPS_PROXY=http://127.0.0.1:8888 node /Users/<OMITTED>/git-clone/firebase-tools/lib/bin/firebase.js projects:list`
```
$ HTTPS_PROXY=http://127.0.0.1:8888 node /Users/<OMITTED>/git-clone/firebase-tools/lib/bin/firebase.js projects:list
✔ Preparing the list of your Firebase projects
<OMITTED>

15 project(s) total.
```

### using node 24.18.0

1. Run `node proxy.js` - simulate a proxy
2. Switch to `node v26.14.0`

```
$ node -v
v24.18.0
```

3. Run `$ HTTPS_PROXY=http://127.0.0.1:8888 node /Users/<OMITTED>/git-clone/firebase-tools/lib/bin/firebase.js projects:list`
```
$ HTTPS_PROXY=http://127.0.0.1:8888 node /Users/<omitted>/git-clone/firebase-tools/lib/bin/firebase.js projects:list
✔ Preparing the list of your Firebase projects
<OMITED>

15 project(s) total.
```

