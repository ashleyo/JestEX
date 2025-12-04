# Unit Testing - some notes

## This is a summary of the strategic advantages and core principles of unit testing, adapted for a JavaScript context.



Unit testing is a fundamental discipline in software development that focuses on validating the smallest parts of an application in isolation
. While the syntax may vary between languages, the philosophy behind why we write these tests remains consistent, particularly when adopting a Test-Driven Development (TDD) approach.



### The Philosophy: "Test-Driven Development" (TDD)

The most disciplined approach to unit testing involves writing the test *before* the code.

In this workflow, you write a test that checks a specific requirement for a function that does not yet exist or has no logic. Naturally, this test will fail initially. You then write only enough code to make that specific test pass.

In the most 'hard core' approach you write **all** the tests for the application before any code is written based on the requirements for the project.

This cycle ensures that your testing suite is not just an afterthought, but an integral driver of the development process.

### Strategic Advantages
The materials highlight five specific benefits to this "testing-centric" strategy, applicable regardless of when the tests are written:

1. Clarification of Requirements: Writing a test before implementation forces you to detail exactly what the function is supposed to do and what the API (inputs and outputs) should look like.

2. Prevention of "Over-coding": The test acts as a boundary. When the test cases pass, the function is considered complete, preventing developers from adding unnecessary features or logic.

3. Safe Refactoring: When optimizing or rewriting code, existing unit tests provide proof that the new version behaves exactly like the old version, ensuring no functionality is lost or broken. This allows the freedom and security to refactor freely.

4. Maintenance Security: Tests cover your ass during maintenance. If a future change inadvertently breaks old code, the test suite will catch it immediately, providing a safety net against regression (and making it clear that the new bug was introduced by the new code).

5. Team Collaboration: Comprehensive tests prevent team members from breaking one another's code. In team settings, sharing unit tests defines specifications clearly, ensuring that independent developments integrate correctly.

### Core Principles of a Unit Test

A proper unit test must adhere to the following principles:

#### Atomicity

 Each test must answer a single specific questiuon about the code. Beware 'portmanteau' tests. (Exception, if the test logic is identical, but ony the test data changes then write these as tests that iterate over the test data)

#### Automation

The test runs completely by itself without human input.

#### Self-Determination

The test must determine pass or fail status automatically, without requiring human interpretation of the results. 

Most test frameworks prefer a laconic 'passed' for success - output of any sort becomes problematic when the number of tests is large - someone has to read it.

#### Isolation

> Every test is an island.

Each test must run independently, separate from other test cases, ensuring that they do not influence each other’s execution.

+ implies that each test/test-suite should include its own setup and teardown **or** have no side-effects
+ further implies that the order the tests are run in should never matter

### Beyond the "Happy Path"

A critical aspect of the "why" in unit testing is ensuring applications fail correctly. It is not enough to test that functions succeed with valid input; you must also verify they handle bad input appropriately.

#### Halt and Catch Fire

If a program receives invalid input, it is better for it to fail quickly and noisily rather than silently returning a bogus value. Unit tests should verify that the code throws specific errors or exceptions when boundaries (such as negative numbers where only positives are allowed) are crossed. 

Obviously it is undesirable in an app (as opposed to a utility) that errors/exceptions are shown to the user - this may lead to further development where these conditions are handled cleanly (e.g. by re-prompting), but during development if something is erroneous we absolutely want to know.

#### Symmetry and Round-Trips

For conversion logic (e.g., Format A to Format B), tests can verify symmetry. If you convert input A to output B, and then convert output B back, you should arrive at the original input A. This "round-trip" verification ensures internal consistency across the entire range of valid inputs and is a gold-standard where applicable.

+ In a sense all programs are conversions - they accept some input and convert it into some output
+ However symmetry is not always a thing - not all functions have an inverse (fortunately!). 

### Jest

In the context of JavaScript, frameworks like Jest are designed to support these principles by offering zero-configuration setups, isolation where tests run in parallel processes, and rich assertion APIs to verify both values and thrown errors.

Most unit-test frameworks are highly similar - knowledge of Jest would be directly useful with Pythons's `unittest` and the modified version of that used by Django (which you will meet in Unit 3/4).
