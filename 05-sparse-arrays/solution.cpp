#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

vector<int> matchingStrings(const vector<string>& stringList, const vector<string>& queries) {
    unordered_map<string, int> frequencyMap;
    frequencyMap.reserve(stringList.size());

    for (const string& s : stringList) {
        ++frequencyMap[s];
    }

    vector<int> results;
    results.reserve(queries.size());
    for (const string& q : queries) {
        auto it = frequencyMap.find(q);
        results.push_back(it != frequencyMap.end() ? it->second : 0);
    }

    return results;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<string> stringList(n);
    for (int i = 0; i < n; ++i) cin >> stringList[i];

    int q;
    if (!(cin >> q)) return 0;

    vector<string> queries(q);
    for (int i = 0; i < q; ++i) cin >> queries[i];

    vector<int> counts = matchingStrings(stringList, queries);
    for (int count : counts) {
        cout << count << '\n';
    }

    return 0;
}
