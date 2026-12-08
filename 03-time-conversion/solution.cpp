#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>

using namespace std;

string timeConversion(const string& s) {
    int hour = stoi(s.substr(0, 2));
    string middle = s.substr(2, 6);
    string period = s.substr(8, 2);

    if (period == "AM") {
        if (hour == 12) hour = 0;
    } else if (period == "PM") {
        if (hour != 12) hour += 12;
    }

    ostringstream oss;
    oss << setw(2) << setfill('0') << hour << middle;
    return oss.str();
}

int main() {
    string s;
    if (cin >> s) {
        cout << timeConversion(s) << '\n';
    }
    return 0;
}
