The Johnson–Lindenstrauss lemma is one of those results that sounds too good to be true the first time you hear it: any $n$ points in high-dimensional space can be squashed down to $O(\log n)$ dimensions while keeping every pairwise distance almost the same. The dimension of the original space doesn't matter at all.

## The statement

**Lemma (Johnson–Lindenstrauss).** For any $0 < \varepsilon < 1$ and any points $x_1, \dots, x_n \in \mathbb{R}^d$, there is a linear map $f : \mathbb{R}^d \to \mathbb{R}^k$ with $k = O(\varepsilon^{-2} \log n)$ such that for all $i, j$,

$$
(1 - \varepsilon)\,\|x_i - x_j\|_2^2 \;\le\; \|f(x_i) - f(x_j)\|_2^2 \;\le\; (1 + \varepsilon)\,\|x_i - x_j\|_2^2 .
$$

## Why it's true

The map is just a random matrix. Let $A \in \mathbb{R}^{k \times d}$ have independent entries drawn from $\mathcal{N}(0, 1/k)$, and set $f(x) = Ax$.

Since $f$ is linear, $f(x_i) - f(x_j) = A(x_i - x_j)$, so it is enough to show that $A$ approximately preserves the norm of each of the $\binom{n}{2}$ difference vectors. Fix one such vector and scale it so that $\|x\|_2 = 1$. Each coordinate $(Ax)_\ell = \sum_m A_{\ell m} x_m$ is a sum of independent Gaussians, so it is itself distributed as $\mathcal{N}(0, 1/k)$. That means

$$
\|Ax\|_2^2 = \sum_{\ell=1}^{k} (Ax)_\ell^2
$$

is $\frac{1}{k}$ times a chi-squared random variable with $k$ degrees of freedom. Its expectation is exactly $1$, and standard concentration for chi-squared variables gives

$$
\Pr\left[\,\big|\|Ax\|_2^2 - 1\big| > \varepsilon\,\right] \le 2e^{-c\,\varepsilon^2 k}
$$

for an absolute constant $c > 0$.

Now take a union bound over all $\binom{n}{2} < n^2$ pairs. The probability that *any* distance is distorted by more than a $(1 \pm \varepsilon)$ factor is at most $2n^2 e^{-c\varepsilon^2 k}$, which is below $1$ once $k \ge \frac{3 \ln n}{c\,\varepsilon^2}$. So a good map exists. In fact, a random one works with high probability.

## A quick experiment

You can watch this happen in a few lines of NumPy:

```python
import numpy as np

n, d, k = 500, 10_000, 400
X = np.random.randn(n, d)
A = np.random.randn(k, d) / np.sqrt(k)
Y = X @ A.T

i, j = np.triu_indices(n, 1)
before = np.linalg.norm(X[i] - X[j], axis=1)
after = np.linalg.norm(Y[i] - Y[j], axis=1)
ratio = (after / before) ** 2
print(ratio.min(), ratio.max())  # both close to 1
```

> The surprising part isn't that random projections preserve distances on average. It's that they preserve *all* of them at once, with a target dimension that depends only on $n$.

## Further reading

- Dasgupta and Gupta, [An elementary proof of a theorem of Johnson and Lindenstrauss](https://doi.org/10.1002/rsa.10073) (2003).
- Larsen and Nelson, [Optimality of the Johnson–Lindenstrauss lemma](https://arxiv.org/abs/1609.02094) (2017), which shows the $O(\varepsilon^{-2}\log n)$ bound can't be improved in general.
