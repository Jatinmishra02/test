// Two non-empty linked lists representing two non-negative integers. The digits are
// stored in reverse order, and each of their nodes contains a single digit. Add the two
// numbers and return the sum as a linked list.
// Example 1:
// Input: s = l1 = [2,4,3], l2 = [5,6,4]
// Output: [7,0,8]

function ListNode(val, next = null){
    this.val = val;
    this.next = next;
}
var addTwoNumbers = function(l1, l2){
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null || carry !==0){
        let sum = carry;
        if(l1 !== null){
            sum += l1.val;
            l1 =l1.next;
        }

        if(l1 !== null){
            sum += l1.val;
            l2 = l2.next;
        }
        carry = Math.floor(sum/10);
        current.next = new ListNode(sum % 10);
        current = current.next;
    }
    return dummy.next;
}


//example Run 

//l1 = [2,4,3]
const l1 = new ListNode(2,new ListNode(4, new ListNode(3)));

// l2 = [5,6,4]
const l2 = new ListNode(5,new ListNode(6, new ListNode(4)));

const result = addTwoNumbers(l1, l2);

//output : [7,0,0]
