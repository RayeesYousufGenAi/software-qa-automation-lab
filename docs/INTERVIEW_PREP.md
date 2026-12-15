# Interview Preparation — `software-qa-automation-lab`

- **Category:** Cybersecurity and Software QA
- **Target Role:** Software QA Engineer
- **Architecture:** API contract field-presence and runtime type validator.
- **Key Design Decision:** Distinguishing arrays from plain objects during contract verification.
- **Testing & Quality:** Automated unit/integration tests run offline without paid API keys (`1/1` passing).
- **Limitations:** Baseline deterministic heuristics are designed for reproducible benchmarking and should be paired with human expert review in production.
- **Common Interview Question:** *How would you extend `software-qa-automation-lab` for production scale?* Add persistent storage (PostgreSQL), async worker queues, configurable rubric weights, and human-in-the-loop audit logs.
