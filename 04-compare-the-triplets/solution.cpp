#include <iostream>
#include <vector>

using namespace std;

vector<int> compareTriplets(const vector<int>& a, const vector<int>& b) {
    int aliceScore = 0;
    int bobScore = 0;

    for (size_t i = 0; i < 3; ++i) {
        if (a[i] > b[i]) {
            ++aliceScore;
        } else if (b[i] > a[i]) {
            ++bobScore;
        }
    }

    return {aliceScore, bobScore};
}

int main() {
    vector<int> a(3), b(3);
    for (int i = 0; i < 3; ++i) cin >> a[i];
    for (int i = 0; i < 3; ++i) cin >> b[i];

    vector<int> result = compareTriplets(a, b);
    cout << result[0] << ' ' << result[1] << '\n';
    return 0;
}
