#include <cmath>
#include <cstdlib>
#include <iostream>
#include <vector>

using namespace std;

int diagonalDifference(const vector<vector<int>>& arr) {
    const int n = static_cast<int>(arr.size());
    long long primarySum = 0;
    long long secondarySum = 0;

    for (int i = 0; i < n; ++i) {
        primarySum += static_cast<long long>(arr[i][i]);
        secondarySum += static_cast<long long>(arr[i][n - 1 - i]);
    }

    return static_cast<int>(llabs(primarySum - secondarySum));
}

int main() {
    int n;
    if (!(cin >> n)) return 0;

    vector<vector<int>> arr(n, vector<int>(n));
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            cin >> arr[i][j];
        }
    }

    cout << diagonalDifference(arr) << '\n';
    return 0;
}
