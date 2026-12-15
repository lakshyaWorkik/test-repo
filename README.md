# test-repo

A small test repository used for trying out Git workflows: branches, merges, pull requests and commits.

## Contents

| Path        | Description                                                                 |
|-------------|-----------------------------------------------------------------------------|
| `test1.txt` | A plain-text scratch file of test lines, edited over the repo's history.    |
| `README.md` | This file.                                                                  |

## Branch history

The history on `main` comes from a series of small edits to `test1.txt` (typo fixes and content updates), merged in from feature branches `branch1` and `branch2` through pull requests.

## Usage

There is no build step, runtime, or dependency. To inspect the content:

```bash
git clone https://github.com/lakshyaWorkik/test-repo.git
cd test-repo
cat test1.txt
git log --oneline
```

## Contributing

Make changes on a feature branch, commit them with a clear message, and open a pull request into `main`.
