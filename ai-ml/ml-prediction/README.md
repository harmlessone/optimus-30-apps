# Supervised ML classification
Reproducible binary classification experiment using scikit-learn's bundled Wisconsin breast cancer dataset. Includes stratified holdout, leakage-safe imputation and scaling, logistic regression, training-only cross-validation for hyperparameter selection, and held-out accuracy, F1, ROC-AUC and confusion matrix. Serializes the fitted pipeline and evaluation report.

```sh
pip install -r requirements.txt
python train.py
pytest -q
```
Python 3.11 recommended. Educational benchmark only, not a medical diagnostic system. No measured results claimed until execution. Never deserialize untrusted joblib artifacts. A larger external validation dataset would be necessary for meaningful generalization claims.
