#include <iostream>
#include <vector>

using namespace std;

vector<int> dynamicArray(int n, const vector<vector<int>>& queries) {
    vector<vector<int>> seqList(n);
    vector<int> answers;
    long long lastAnswer = 0;

    for (const auto& query : queries) {
        int type = query[0];
        long long x = query[1];
        long long y = query[2];
        int idx = static_cast<int>((x ^ lastAnswer) % n);

        if (type == 1) {
            seqList[idx].push_back(static_cast<int>(y));
        } else if (type == 2) {
            const auto& bucket = seqList[idx];
            int elementIndex = static_cast<int>(y % static_cast<long long>(bucket.size()));
            lastAnswer = bucket[elementIndex];
            answers.push_back(static_cast<int>(lastAnswer));
        }
    }

    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;

    vector<vector<int>> queries(q, vector<int>(3));
    for (int i = 0; i < q; ++i) {
        cin >> queries[i][0] >> queries[i][1] >> queries[i][2];
    }

    vector<int> result = dynamicArray(n, queries);
    for (int val : result) {
        cout << val << '\n';
    }

    return 0;
}
